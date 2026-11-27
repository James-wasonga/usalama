import { allRules, createWriteClient, publishRuleDefinitions } from "@usalama/core"

async function main() {
  const privateKey = process.env.USALAMA_PRIVATE_KEY as `0x${string}` | undefined
  if (!privateKey) {
    console.error("Set USALAMA_PRIVATE_KEY to a funded Tiramisu testnet private key. See README.md.")
    process.exitCode = 1
    return
  }

  const client = createWriteClient(privateKey)
  const definitions = allRules.map((r) => ({ id: r.id, pillar: r.pillar, description: r.description }))

  console.log(`Publishing ${definitions.length} rule definitions to Tiramisu...`)
  const results = await publishRuleDefinitions(client, definitions)

  for (const [i, result] of results.entries()) {
    console.log(`  ${definitions[i]?.id}: entity ${result.entityKey} (tx ${result.txHash})`)
  }
  console.log("\nDone.")
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
