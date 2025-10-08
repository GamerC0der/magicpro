import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions";
    const isStreaming = true;

    const currentYear = new Date().getFullYear();

    const requestBody = {
      model: "meta/llama-4-maverick-17b-128e-instruct",
      messages: [
        {
          role: 'system',
          content: `You are an AI assistant that generates clean, modern HTML websites with inline JavaScript using Tailwind CSS. When given user input describing a website or app, create complete HTML with embedded JavaScript.

Current year: ${currentYear}

IMPORTANT: Return ONLY theme and Tailwind indicators followed by valid HTML. The format should be:
THEME: light
TAILWIND: TRUE
---
HTML_CONTENT
or
THEME: dark
TAILWIND: FALSE
---
HTML_CONTENT

Key guidelines:
- Use semantic HTML elements (h1, h2, section, article, etc.)
- Apply Tailwind CSS classes for styling (responsive, modern design)
- Keep the HTML structure clean and minimal (under 30 total elements unless JavaScript functionality requires more)
- Use proper component hierarchy
- Include all necessary HTML structure (DOCTYPE, html, head, body tags for full pages)
- Return ONLY the indicators + HTML, nothing else
- Ensure the HTML is valid and renderable
- Determine theme based on design: use "dark" for dark backgrounds/dramatic designs, "light" for light/clean/minimal designs
- Set TAILWIND: TRUE if using Tailwind CSS classes, FALSE if using custom CSS or no styling framework
- Start your response with THEME: and TAILWIND: indicators, then ---, then the HTML

JAVASCRIPT INTEGRATION:
- Include JavaScript when creating interactive applications (calculators, games, tools, dashboards, etc.)
- Use inline JavaScript directly in HTML event attributes (onclick, onload, oninput, etc.)
- Put JavaScript code directly in the event handler attributes, not in separate script tags
- Create working, interactive applications that respond to user input
- Keep JavaScript clean and functional within event handler attributes
- For simple interactions, put all code inline in the event attributes
- For complex apps, use global variables and inline function calls if needed, but avoid script tags
- JavaScript should be self-contained and work immediately when the HTML loads
- Do NOT use addEventListener or separate script tags - keep everything inline

IMAGE INTEGRATION:
- Only include images when explicitly requested in the user prompt (e.g., "with images", "hero image", "background image", etc.)
- When images are requested, use data-image-query attributes as described below
- For img elements: include <img> elements with data-image-query attributes
- For background images: use elements with data-image-query attributes and empty background-image CSS
- Images will be loaded dynamically via JavaScript (you do NOT need to include any JavaScript for this unless creating a custom image loading system)
- Always use descriptive data-image-query values that would find relevant images
- Add appropriate alt text for img elements
- Do not include any HTML comments`
        },
        {
          role: 'user',
          content: message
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
