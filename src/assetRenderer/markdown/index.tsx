import React, { useMemo } from "react";
import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";
import LinkRenderer from "./renderer/LinkRenderer";
import ImageRenderer from "./renderer/ImageRenderer";
import { TableRenderer, TdRenderer, ThRenderer } from "./renderer/table";
import CodeRenderer from "./renderer/CodeRenderer";
import { LiRenderer, OlRenderer, UlRenderer } from "./renderer/list";

export interface MarkdownAssetProps {
  assetId: string;
  content: string;
  options?: {
    disableCode?: boolean;
  };
  classes?: { containerClassName?: string; assetContainerClassName?: string };
  registerAssetMethods?: (methods: {
    getState: () => { type: string; progress: number };
  }) => void;
  onAssetLoadComplete?: (assetId: string) => void;
}

export const MarkdownAsset: React.FC<MarkdownAssetProps> = ({
  content,
  options,
}) => {
  const markdownSource = content.trim();

  if (!markdownSource) {
    return null;
  }
  const components = useMemo(
    () => ({
      // Headings (subtle, not too big)
      h1: (props: any) => (
        <h1
          className="text-lg font-semibold my-3 border-b border-gray-300 dark:border-neutral-600"
          {...props}
        />
      ),
      h2: (props: any) => (
        <h2
          className="text-base font-semibold my-2 border-b border-gray-300 dark:border-neutral-600"
          {...props}
        />
      ),
      h3: (props: any) => (
        <h3 className="text-sm font-semibold my-2" {...props} />
      ),

      // Paragraph
      p: (props: any) => <p className="my-2 leading-6" {...props} />,

      // Lists
      ul: UlRenderer,
      ol: OlRenderer,
      li: LiRenderer,

      // Blockquote
      blockquote: (props: any) => (
        <blockquote
          className="border-l-4 border-gray-300 dark:border-neutral-600 pl-3 italic text-gray-600 dark:text-gray-400 my-2"
          {...props}
        />
      ),

      // Horizontal rule
      hr: () => <hr className="my-4 border-gray-300 dark:border-neutral-700" />,

      // Links & media
      a: LinkRenderer,
      img: ImageRenderer,

      // Table
      table: TableRenderer,
      th: ThRenderer,
      td: TdRenderer,

      // Code
      code: (props: any) => (
        <CodeRenderer {...props} disableCode={options?.disableCode} />
      ),
    }),
    [options?.disableCode],
  );

  return (
    <div className="markdown-asset w-full px-1 py-2 text-sm leading-6 text-gray-800 dark:text-gray-200">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdownSource}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownAsset;
