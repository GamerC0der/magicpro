const html = `<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background: #f5f5f5;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            text-align: center;
        }
        p {
            color: #666;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to My Website</h1>
        <p>This is a sample HTML page.</p>
    </div>
</body>
</html>`;

const diffContent = `8:         body {
9:             font-family: Arial, sans-serif;
10:             margin: 20px;
11:             background: #121212;
12:         }
15:         .container {
16:             max-width: 800px;
17:             margin: 0 auto;
18:             background: #1e1e1e;
19:             padding: 20px;
20:             border-radius: 8px;
21:             box-shadow: 0 2px 10px rgba(0,0,0,0.5);
22:         }
25:         h1 {
26:             color: #ffffff;
27:             text-align: center;
28:         }
31:         p {
32:             color: #e0e0e0;
33:             line-height: 1.6;
34:         }`;

function applyDiffEdit(html, diffContent) {
  const lines = html.split('\n');
  const diffLines = diffContent.split('\n');

  let i = 0;
  while (i < diffLines.length) {
    const trimmedLine = diffLines[i].trim();
    if (!trimmedLine) {
      i++;
      continue;
    }

    const match = trimmedLine.match(/^(\d+):\s*(.+)$/);
    if (match) {
      const startLineNum = parseInt(match[1]) - 1;
      const startContent = match[2];

      let endLineNum = startLineNum;
      let replacementLines = [startContent];
      i++;

      while (i < diffLines.length) {
        const nextTrimmed = diffLines[i].trim();
        const nextMatch = nextTrimmed.match(/^(\d+):\s*(.+)$/);
        if (nextMatch && parseInt(nextMatch[1]) - 1 === endLineNum + 1) {
          replacementLines.push(nextMatch[2]);
          endLineNum++;
          i++;
        } else {
          break;
        }
      }

      console.log(`Replacing lines ${startLineNum + 1}-${endLineNum + 1} with:`, replacementLines);

      if (startLineNum >= 0 && startLineNum < lines.length) {
        lines.splice(startLineNum, endLineNum - startLineNum + 1, ...replacementLines);
      } else if (startLineNum >= lines.length) {
        while (lines.length < startLineNum) {
          lines.push('');
        }
        lines.splice(startLineNum, 0, ...replacementLines);
      }
    } else {
      i++;
    }
  }

  return lines.join('\n');
}

const result = applyDiffEdit(html, diffContent);
console.log('RESULT:');
console.log(result);
