import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { readFileSync } from "node:fs";

export async function makeEnv() {
  return initializeTestEnvironment({
    projectId: "demo-desiderata",
    firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 },
  });
}
// auth: undefined => niezalogowany; { sub, email_verified, admin } => token
export function ctx(env, auth) {
  return auth ? env.authenticatedContext(auth.sub, auth).firestore()
              : env.unauthenticatedContext().firestore();
}
