import { Terminal } from "@/features/terminal";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("terminal");

export default function TerminalPage() {
  return (
    <>
      <h1 className="sr-only">Max Global Tech Engineering Terminal</h1>
      <Terminal />
    </>
  );
}
