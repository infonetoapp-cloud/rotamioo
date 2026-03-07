import {
  parseOriginsInput,
  runTravelpayoutsIngestion,
} from "./lib/travelpayouts-ingestion.mjs";

function parseOriginsFromArgv() {
  const direct = process.argv.find((arg) => arg.startsWith("--origins="));

  if (!direct) {
    return undefined;
  }

  return parseOriginsInput(direct.replace("--origins=", ""));
}

try {
  const summary = await runTravelpayoutsIngestion({
    origins: parseOriginsFromArgv(),
  });

  console.log("");

  if (summary.skipped) {
    console.log("İngestion atlandı.");
    console.log(`Sebep: ${summary.reason}`);
  } else {
    console.log("İngestion tamamlandı.");
    console.log(`Run ID: ${summary.runId}`);
    console.log(`Taranan sayfa: ${summary.pagesScanned}`);
    console.log(`Yazılan snapshot: ${summary.snapshotsWritten}`);
    console.log(`Oluşan deal: ${summary.dealsCreated}`);
  }
} catch (error) {
  console.error("İngestion başarısız oldu.");
  console.error(error);
  process.exitCode = 1;
}
