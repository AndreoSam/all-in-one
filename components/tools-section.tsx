import { DocumentTools } from "@/components/document-tools";
import { ImageTools } from "@/components/image-tools";
import { QrTools } from "@/components/qr-tools";

export function ToolsSection() {
  return (
    <div className="space-y-20 pb-20">
      {/* <section id="documents">
        <DocumentTools />
      </section>
      <section id="images">
        <ImageTools />
      </section> */}
      <section id="qr-codes">
        <QrTools />
      </section>
    </div>
  );
}
