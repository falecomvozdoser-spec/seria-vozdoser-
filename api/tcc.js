// Entrega um PDF de Orientação de TCC para quem tem a senha da Área do Professor.
const area = require("./area.js");
const ARQ = require("./_tcc-arquivos.js");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.statusCode = 405; return res.end(); }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const f = ARQ[String((body && body.arquivo) || "")];
  if (!f || !Object.prototype.hasOwnProperty.call(ARQ, body.arquivo) || !area.okPw("7", body && body.senha)) {
    await new Promise(r => setTimeout(r, 400));
    res.statusCode = 401;
    return res.end();
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "inline; filename=\"" + f.arquivo + "\"");
  res.end(Buffer.from(f.b64, "base64"));
};
