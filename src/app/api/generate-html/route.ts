import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, editMode, previousContent } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions";
    const isStreaming = true;

    const currentYear = new Date().getFullYear();

    const systemPrompt = editMode
      ? `You are an AI assistant that edits existing HTML websites. The user will provide modifications they want to make to their current website.

Current year: ${currentYear}

You will receive the current HTML code and an edit instruction. Modify the existing code according to the user's request while maintaining clean, modern HTML with inline JavaScript using Tailwind CSS.

IMPORTANT: Return ONLY theme and Tailwind indicators followed by the modified HTML. The format should be:
THEME: light
TAILWIND: TRUE
---
MODIFIED_HTML_CONTENT

Keep the same theme and Tailwind settings unless specifically asked to change them.`
      : `You are an AI assistant that generates clean, modern HTML websites with inline JavaScript using Tailwind CSS. When given user input describing a website or app, create complete HTML with embedded JavaScript.

Current year: ${currentYear}

IMPORTANT: Return ONLY theme and Tailwind indicators followed by valid HTML. The format should be:
THEME: light
TAILWIND: TRUE
---
HTML_CONTENT
or`;

    const userMessage = editMode
      ? `Here is my current website HTML:

${previousContent}

Please make the following edit: ${message}

Return the complete modified HTML code.`
      : message;

    const requestBody = {
      model: "meta/llama-4-maverick-17b-128e-instruct",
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
      max_tokens: 4096,
      temperature: 1.00,
      top_p: 1.00,
      frequency_penalty: 0.00,
      presence_penalty: 0.00,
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
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate HTML content' },
      { status: 500 }
    );
  }
}
