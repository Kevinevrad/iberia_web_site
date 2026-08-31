interface JsonLdProps {
  id: string;
  data: Record<string, unknown>;
}

/**
 * Injecte un bloc de données structurées JSON-LD (SEO).
 * Le contenu est sérialisé avec échappement des chevrons ouvrants
 * pour empêcher toute fermeture prématurée de la balise script.
 */
function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default JsonLd;