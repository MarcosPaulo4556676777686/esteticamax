import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const leadsFilePath = path.resolve(__dirname, "../data/leads.json");

async function readLeads() {
  try {
    const content = await readFile(leadsFilePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function createLead(request, response, next) {
  try {
    const leads = await readLeads();
    const lead = {
      id: crypto.randomUUID(),
      nome: request.body.nome.trim(),
      telefone: request.body.telefone.trim(),
      interesse: request.body.interesse?.trim() || "",
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);
    await writeFile(leadsFilePath, JSON.stringify(leads, null, 2));

    console.log("Novo lead capturado:", lead);

    response.status(201).json({
      message: "Recebemos seu interesse. Vamos continuar seu atendimento no WhatsApp.",
      lead,
    });
  } catch (error) {
    next(error);
  }
}
