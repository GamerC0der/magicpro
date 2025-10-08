import { NextRequest, NextResponse } from 'next/server';

async function searchImages(searchTerm: string): Promise<string[]> {
  const wikiUrl = `https://commons.wikimedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(searchTerm)}&limit=10&namespace=6&format=json&origin=*`;
  const response = await fetch(wikiUrl, {
    headers: {
      'User-Agent': 'MagicPro/1.0 (https://github.com/matthewfoote/magicpro)'
    }
  });
  if (!response.ok) {
    return [];
  }
  const opensearchData = await response.json();
  const titles = opensearchData[1] || [];
  if (titles.length === 0) {
    return [];
  }
  const titlesParam = titles.slice(0, 5).map((title: string) => encodeURIComponent(title)).join('|');
  const imageUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${titlesParam}&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json&origin=*`;
  const imageResponse = await fetch(imageUrl, {
    headers: {
      'User-Agent': 'MagicPro/1.0 (https://github.com/matthewfoote/magicpro)'
    }
  });
  if (!imageResponse.ok) {
    return [];
  }
  const imageData = await imageResponse.json();
  const images: string[] = [];
  if (imageData.query && imageData.query.pages) {
    Object.values(imageData.query.pages).forEach((page: any) => {
      if (page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
        images.push(page.imageinfo[0].url);
      }
    });
  }
  return images;
}

function generateFallbackQueries(originalQuery: string): string[] {
  const words = originalQuery.toLowerCase().split(/\s+/).filter(word => word.length > 2);
  const queries = [originalQuery];

  const synonyms: Record<string, string[]> = {
    'toy': ['plush', 'stuffed animal', 'figure'],
    'car': ['automobile', 'vehicle', 'auto'],
    'animal': ['creature', 'beast', 'wildlife'],
    'food': ['meal', 'dish', 'cuisine'],
    'building': ['structure', 'architecture', 'construction'],
    'landscape': ['scenery', 'terrain', 'nature'],
    'portrait': ['face', 'person', 'photography'],
    'product': ['item', 'goods', 'merchandise']
  };

  if (words.length > 1) {
    queries.push(words.slice(-1)[0]);
    const lastWord = words.slice(-1)[0];
    if (synonyms[lastWord]) {
      synonyms[lastWord].forEach(synonym => {
        queries.push(synonym);
        if (words.length > 2) {
          queries.push(words.slice(0, -1).concat(synonym).join(' '));
        }
      });
    }
  }

  if (words.length > 2) {
    queries.push(words.slice(-2).join(' '));
    queries.push(words.slice(1).join(' '));
  }

  if (words.length > 3) {
    queries.push(words.slice(0, 2).join(' '));
    queries.push(words.slice(1, -1).join(' '));
  }

  if (words.length > 4) {
    queries.push(words.slice(0, 3).join(' '));
  }

  return [...new Set(queries)];
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
      return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
    }

    const fallbackQueries = generateFallbackQueries(query);

    for (const searchQuery of fallbackQueries) {
      const images = await searchImages(searchQuery);
      if (images.length > 0) {
        return NextResponse.json({ images: images.slice(0, 5) });
      }
    }

    return NextResponse.json({ images: [] });

  } catch (error) {
    console.error('Image search error:', error);
    return NextResponse.json(
      { error: 'Failed to search images' },
      { status: 500 }
    );
  }
}
