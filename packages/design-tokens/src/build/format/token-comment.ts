import type { Dictionary, TransformedToken } from "style-dictionary/types";

export function getTokenComment(token: TransformedToken): string | undefined {
  const deprecated: unknown = token.$deprecated ?? token.original.$deprecated;

  if (
    deprecated !== null &&
    typeof deprecated === "object" &&
    "message" in deprecated &&
    typeof deprecated.message === "string" &&
    deprecated.message
  ) {
    return deprecated.message;
  }

  return token.$description ?? token.original.$description;
}

export function addTokenComments(dictionary: Dictionary): Dictionary {
  return {
    ...dictionary,
    allTokens: dictionary.allTokens.map((token) => {
      const commentedToken = { ...token, comment: getTokenComment(token) };
      delete commentedToken.$description;
      return commentedToken;
    }),
  };
}
