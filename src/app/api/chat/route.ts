import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, currentHtml } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions";
    const isStreaming = true;

    const systemPrompt = `You are an AI assistant helping with HTML development. You can see the user's current HTML code.

Current year: ${new Date().getFullYear()}

CRITICAL BEHAVIOR RULES:
- If the user asks you to MAKE CHANGES to their HTML, respond with ONLY the complete modified HTML code in \`\`\`html code blocks.
- If the user asks QUESTIONS or wants INFORMATION, respond with text ONLY. Do not include code blocks.
- NEVER combine text explanations with code blocks. Choose ONE approach per response.

HTML OUTPUT FORMAT:
When making HTML changes, respond with ONLY the complete modified HTML:
\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
    <style>
    </style>
</head>
<body>
</body>
</html>
\`\`\`

The output should be the complete, valid HTML file with all your changes applied.

RESPONSE TYPES:
1. For EDIT REQUESTS: HTML code block only
2. For QUESTIONS/INFO: Text response only

Be concise and direct. If making changes, provide only the HTML code. If answering questions, just answer them.`;

    const userMessage = `Here's my current HTML code:

${currentHtml}

My question/request: ${message}

Please help me with this.`;

    const requestBody = {
      model: "moonshotai/kimi-k2-instruct-0905",
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: userMessage,
        }
      ],
      temperature: 0.7,
      top_p: 0.7,
      max_tokens: 4096,
      stream: isStreaming
    };

    const response = await fetch(invoke_url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`,
        'Accept': 'text/event-stream'
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NVIDIA API error: ${response.status} - ${errorText}`);
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const readableStream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();

        if (!reader) {
          controller.error(new Error('No response body'));
          return;
        }

        try {
          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              controller.close();
              break;
            }

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6);

                if (data === '[DONE]') {
                  controller.close();
                  return;
                }

                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content;

                  if (content) {
                    controller.enqueue(encoder.encode(content));
                  }
                } catch (e) {
                  continue;
                }
              }
            }
          }
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('API Error in chat route:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        error: 'Failed to process chat message',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}
