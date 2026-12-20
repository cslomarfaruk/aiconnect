// Answer a failed request with a 500, unless part of the response has
// already gone out. Once headers are sent, writeHead would throw
// ERR_HTTP_HEADERS_SENT, so the only option left is to close the response.
export function answerServerError(response) {
  if (response.headersSent) {
    response.destroy();
    return;
  }
  response.writeHead(500).end();
}
