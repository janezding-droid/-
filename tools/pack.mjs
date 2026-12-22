import { bake } from "./bake.mjs";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { draco, dedup, join, prune } from "@gltf-transform/functions";
import d from "draco3dgltf";
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "draco3d.encoder": await d.createEncoderModule(),
    "draco3d.decoder": await d.createDecoderModule(),
  });
for (const f of process.argv.slice(2)) {
  const doc = await io.read(f);
  console.log(
    f,
    doc
      .getRoot()
      .listAnimations()
      .map((a) => a.getName()),
    doc
      .getRoot()
      .listNodes()
      .some((a) => a.getName() === "Camera_Ult_Anchor"),
  );
  await doc.transform(
    dedup(),
    join({ keepNamed: false, cleanup: false }),
    prune({ keepLeaves: true }),
    draco(),
  );
  bake(doc, f.includes("maps/"));
  await io.write(f, doc);
}
