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

const lines = html.split('\n');
const diffLines = diffContent.split('\n');

console.log('Applying diff...');
for (const diffLine of diffLines) {
  const trimmedLine = diffLine.trim();
  if (!trimmedLine) continue;

  const match = trimmedLine.match(/^(\d+):\s*(.+)$/);
  if (match) {
    const lineNum = parseInt(match[1]) - 1;
    const newContent = match[2];
    
    console.log(`Line ${lineNum + 1} -> "${newContent}"`);
    
    if (lineNum >= 0 && lineNum < lines.length) {
      lines[lineNum] = newContent;
    }
  }
}

console.log('\nResult:');
console.log(lines.join('\n'));
