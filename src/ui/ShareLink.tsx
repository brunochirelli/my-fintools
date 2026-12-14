import { CopyButton } from "./CopyButton";
import "./ShareLink.css";

type ShareLinkProps = {
  url: string;
  query: string;
};

// UC-001 BR-013: the link is offered with every result, with its query string shown.
export function ShareLink({ url, query }: ShareLinkProps) {
  return (
    <div className="share-link">
      <CopyButton
        label="Copiar link deste cálculo"
        text={url}
        copiedMessage="Link copiado."
        failedMessage="Não foi possível copiar o link."
      />
      <p className="share-link-query">{query}</p>
    </div>
  );
}
