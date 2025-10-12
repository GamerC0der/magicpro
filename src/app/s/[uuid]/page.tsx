async function getHtmlFromS3(uuid: string): Promise<string | null> {
  try {
    const generateLinkUrl = `https://${process.env.BACKEND}/generate_link/${uuid}`;
    console.log('API: Fetching generate link URL:', generateLinkUrl);
    const linkResponse = await fetch(generateLinkUrl, {
      headers: {
        'Cookie': `AIOHTTP_SESSION=${process.env.FETCH_KEY}`,
      },
    });

    if (!linkResponse.ok) {
      console.log(`API: Failed to generate download link for UUID: ${uuid}, status: ${linkResponse.status}`);
      return null;
    }

    const downloadPath = await linkResponse.text();

    const downloadUrl = `https://${process.env.BACKEND}${downloadPath}`;
    console.log('API: Fetching content URL:', downloadUrl);

    const contentResponse = await fetch(downloadUrl, {
      headers: {
        'Cookie': `AIOHTTP_SESSION=${process.env.FETCH_KEY}`,
      },
    });

    if (!contentResponse.ok) {
      console.log(`API: Failed to fetch content for UUID: ${uuid}, status: ${contentResponse.status}`);
      return null;
    }

    const body = await contentResponse.text();
    return body || null;
  } catch (error) {
    console.log(`API: Content does not exist for UUID: ${uuid}`, error);
    return null;
  }
}

export default async function SharePage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  const html = await getHtmlFromS3(uuid);

  if (!html) {
    console.log(`Content not found for UUID: ${uuid}`);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-2">Content Not Found</h1>
          <p className="text-gray-600">The requested content could not be found or has expired.</p>
        </div>
      </div>
    );
  }

  // If the HTML contains a full document, extract just the body content
  // to avoid hydration mismatches with nested html/body tags
  if (html.includes('<html')) {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      return <div dangerouslySetInnerHTML={{ __html: bodyMatch[1] }} />;
    }
  }

  // Otherwise, render it within a container
  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}
