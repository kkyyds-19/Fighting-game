import fs from "fs-extra";
import path from "path";

//symlink同步
export const symlinkCommon = async () => {
  const src = path.resolve(__dirname, "../Common");
  const dst = path.resolve(__dirname, "../../../client/assets/Scripts/Common");

  const isSameTarget = await fs
    .realpath(dst)
    .then((real) => path.resolve(real) === src)
    .catch(() => false);

  if (isSameTarget) {
    console.log("同步成功！");
    return;
  }

  await fs
    .remove(dst)
    .catch(() => {
      return;
    });

  const symlinkType: "junction" | "dir" = process.platform === "win32" ? "junction" : "dir";

  try {
    await (fs as any).symlink(src, dst, symlinkType);
    console.log("同步成功！");
  } catch (e) {
    console.log("同步失败！", e);
  }
};
