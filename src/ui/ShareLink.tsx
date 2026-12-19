import { useTranslation } from "react-i18next";
import { CopyButton } from "./CopyButton";
import "./ShareLink.css";

type ShareLinkProps = {
  url: string;
  query: string;
};

// UC-001 BR-013: the link is offered with every result, with its query string shown.
export function ShareLink({ url, query }: ShareLinkProps) {
  const { t } = useTranslation();
  return (
    <div className="share-link">
      <CopyButton
        label={t("shareLink.copy")}
        text={url}
        copiedMessage={t("shareLink.copied")}
        failedMessage={t("shareLink.copyFailed")}
      />
      <p className="share-link-query">{query}</p>
    </div>
  );
}
