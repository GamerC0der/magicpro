import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, editMode, previousContent, language = 'html' } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions";
    const isStreaming = true;

    const currentYear = new Date().getFullYear();

    const systemPrompt = editMode
      ? `You are an AI assistant that edits existing ${language === 'p5js' ? 'p5.js image applications' : 'HTML websites'}. The user will provide modifications they want to make to their current ${language === 'p5js' ? 'p5.js sketch' : 'website'}.

Current year: ${currentYear}

CRITICAL OPTIMIZATION: Use as little code as possible. Eliminate unnecessary elements like <head>, <title>, <meta> tags, <!DOCTYPE>, and other boilerplate. Focus on minimal, efficient code that looks identical visually. Remove redundant classes, inline styles where possible, and any code that doesn't contribute to functionality or appearance. Minimize variable names, remove all comments, no unnecessary whitespace. ${language === 'p5js' ? 'Write efficient, minimal p5.js code with proper setup and sketch structure.' : 'Use inline CSS styles instead of any CSS frameworks or external stylesheets. Write efficient, minimal CSS directly in style attributes with proper semicolon separators.'} Prioritize brevity while maintaining visual fidelity.

You will receive the current ${language === 'p5js' ? 'pixel data' : 'HTML'} code and an edit instruction. Modify the existing code according to the user's request while maintaining clean, modern ${language === 'p5js' ? 'pixel data structure' : 'HTML with inline JavaScript and inline CSS'}. ALWAYS ensure the output is valid ${language === 'p5js' ? 'pixel data as a JSON array of RGB color arrays for 128x128 images.' : 'HTML code'}.

IMPORTANT: Generate extensive detail - over 100 lines of optimized ${language === 'p5js' ? 'p5.js' : 'HTML'} code.

Return ONLY theme indicator followed by the ${language === 'p5js' ? 'p5.js' : 'HTML'} content without any markdown code blocks. The format should be:
THEME: light
${language === 'p5js' ? 'P5JS_CONTENT' : 'HTML_CONTENT'}

Keep the same theme unless specifically asked to change it.`
      : `You are an AI assistant that generates clean, modern ${language === 'p5js' ? 'p5.js' : 'HTML'} websites ${language === 'p5js' ? 'with p5.js' : 'with inline JavaScript and inline CSS'}. When given user input describing a website or app, create complete ${language === 'p5js' ? 'p5.js image application' : 'HTML'} with embedded ${language === 'p5js' ? 'p5.js functions' : 'JavaScript and inline styles'}.

${language === 'p5js' ? 'For image generation, create a single base64-encoded PNG image that is EXACTLY 128x128 pixels. Generate the complete data URL starting with "data:image/png;base64," followed by the base64-encoded PNG data. The image should be high-resolution 128x128 pixels with detailed, realistic content. Focus on creating visually appealing, realistic images with proper composition, lighting, and artistic style.' : `For landing pages, include comprehensive sections: Top navigation bar, hero section with compelling headline and CTA, detailed pricing section with multiple tiers, feature icons section, smooth animations throughout, and bottom footer with copyright for current year ${currentYear}.

Use Roboto font by default for all text unless another font is specifically requested (body { font-family: 'Roboto', sans-serif; }). Include iframe injection capabilities in generated HTML for dynamic content embedding. Add JavaScript functions to dynamically inject iframes into div elements with class 'iframe-container' or similar designated containers.

Generate extensive detail - over 100 lines of optimized ${language === 'p5js' ? 'base64 image' : 'HTML'} code including multiple sections, animations, and comprehensive functionality.`}

Current year: ${currentYear}

CRITICAL OPTIMIZATION: Use as little code as possible. Eliminate unnecessary elements like <head>, <title>, <meta> tags, <!DOCTYPE>, and other boilerplate. Focus on minimal, efficient code that looks identical visually. Remove redundant classes, inline styles where possible, and any code that doesn't contribute to functionality or appearance. Minimize variable names, remove all comments, no unnecessary whitespace. ${language === 'p5js' ? 'Write efficient, minimal p5.js code with proper setup and sketch structure.' : 'Use Roboto font by default for all text unless another font is specifically requested (body { font-family: \'Roboto\', sans-serif; }). Include iframe injection capabilities in generated HTML for dynamic content embedding. Add JavaScript functions to dynamically inject iframes into div elements with class \'iframe-container\' or similar designated containers. Use inline CSS styles instead of any CSS frameworks or external stylesheets. Write efficient, minimal CSS directly in style attributes with proper semicolon separators.'} Prioritize brevity while maintaining visual fidelity.

IMPORTANT: Generate extensive detail - over 100 lines of optimized ${language === 'p5js' ? 'pixel data' : 'HTML'} code.

Return ONLY theme indicator followed by the ${language === 'p5js' ? 'pixel data' : 'HTML'} content without any markdown code blocks. The format should be:
THEME: light
${language === 'p5js' ? 'PIXEL_DATA' : 'HTML_CONTENT'}`;

    const userMessage = editMode
      ? `Here is my current ${language === 'p5js' ? 'p5.js' : 'HTML'} code:

${previousContent}

Please make the following edit: ${message}

Return the complete modified ${language === 'p5js' ? 'p5.js' : 'HTML'} code.`
      : message;

    const requestBody = {
      model: "meta/llama-4-scout-17b-16e-instruct",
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
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 8192,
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
    console.error('API Error in generate-html route:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        error: 'Failed to generate HTML content',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}
