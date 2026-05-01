const requestHandler =(req, res) => {
    if (req.url ==="/") {
        res.setHeader('content-Type','text/html');
        res.write(`
            <html>
            <head>
            <title>calculator</title>
            <style>
          body {
          margin: 0;
          background: gray;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .calc {
          background: #1e1e2e;
          border-radius: 30px;
          padding: 20px;
          width: 300px;
        }
        .display {
          background: #111;
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 15px;
          text-align: right;
        }
        .expr {
          color: #4da6ff;
          font-size: 14px;
        }
        .result {
          color: white;
          font-size: 36px;
          font-weight: bold;
        }
        input[type="text"] {
          background: none;
          border: none;
          color: white;
          font-size: 28px;
          width: 100%;
          text-align: right;
          outline: none;
        }
        .buttons {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        button {
          padding: 18px;
          border: none;
          border-radius: 12px;
          font-size: 18px;
          cursor: pointer;
          color: white;
        }
        .btn-num { background: #2a2a3e; color: #4da6ff; }
        .btn-op  { background: #4da6ff; }
        .btn-ac  { background: #444; }
        .btn-zero { grid-column: span 2; }
module.exports ={requestHandler};
            </style>
            </head>
            <body>
            <div class="calc">
            <form action="/calculate-result" method="POST">
            
            <div class="display">
            <input type="text" name="expression" id="expr" placeholder="0" readonly />
            </div>

            <div class="buttons">
            <button type="button" class="btn-ac"
            onclick="document.getElementById('expr').value = ''">Ac</button>
            <button type="button" class="btn-ac"
            onclick="let e = document.getElementById('expr');e.value = e.value.slice(0,-1)">Clear</button>
            <button type="button" class="btn-op"
            onclick="document.getElementById('expr').value += '/'"> / </button>
            <button type="button" class="btn-op"
            onclick="document.getElementById('expr').value += '*'"> * </button>

            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '7'"> 7 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '8'"> 8 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '9'"> 9 </button>
            <button type="button" class="btn-op"
            onclick="document.getElementById('expr').value += '-'"> - </button>

            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '4'"> 4 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '5'"> 5 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '6'"> 6 </button>
            <button type="button" class="btn-op"
            onclick="document.getElementById('expr').value += '+'"> + </button>

            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '1'"> 1 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '2'"> 2 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '3'"> 3 </button>

            <button type="button" class="btn-num btn-zero"
            onclick="document.getElementById('expr').value += '0'"> 0 </button>
            <button type="button" class="btn-num"
            onclick="document.getElementById('expr').value += '.'"> . </button>
            <button type="submit" class="btn-op"> = </button>
            </div>

            </form>
            </div>
            </body>
            </html>
            `);
            return res.end();
        }

            if (req.url === "/calculate-result" && req.method === "POST") {
                const body=[];

                req.on("data",chunk => {
                    body.push(Buffer.from(chunk));
                });

                req.on("end",() => {
                    const parsed = Buffer.concat(body).toString();
                    const params = new URLSearchParams(parsed);
                    const expression = params.get("expression");

                    let result;
                    try {
                        result = eval(expression);
                     } catch {
                        result ="Error!";
                     }

                     res.setHeader('content-Type','text/html');
                     res.write(`
                        <html>
                        <head>
                        <title>Result</title>
                        <style>
                        body {
            margin: 0;
            background: gray;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
          }
          .calc {
            background: #1e1e2e;
            border-radius: 30px;
            padding: 30px;
            width: 300px;
            text-align: center;
          }
          .expr { color: #4da6ff; font-size: 16px; margin-bottom: 10px; }
          .result { color: white; font-size: 42px; font-weight: bold; margin-bottom: 20px; }
          a {
            color: #4da6ff;
            text-decoration: none;
            font-size: 16px;
          }
                        </style>
                        </head>
                        <body>
                        <div class="calc">
                        <p class="expr">${expression}</p>
                        <p class="result">= ${result}</p>
                        <a href="/">Go Back</a>
                        </div>
                        </body>
                        </html>
                        `)
                        return res.end();

                });
                return;
            }
};
module.exports ={requestHandler};