import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const transport = new StreamableHTTPClientTransport(new URL("https://mcp-qa.hashkeymerchant.com/"));
const client = new Client({ name: "settleagent-probe", version: "0.1.0" }, { capabilities: {} });
try {
  await client.connect(transport);
  console.log("CONNECTED. server:", JSON.stringify(client.getServerVersion()));
  const tools = await client.listTools();
  console.log("TOOLS:", tools.tools.map(t => t.name).join(", "));
  try {
    const cfg = await client.callTool({ name: "get_chain_config", arguments: {} });
    console.log("CHAIN_CONFIG:", JSON.stringify(cfg).slice(0, 900));
  } catch (e) { console.log("CHAIN_CONFIG_ERROR:", String(e).slice(0, 300)); }
} catch (e) {
  console.log("CONNECT_ERROR:", String(e).slice(0, 500));
}
process.exit(0);
