import assert from 'node:assert/strict';
import test from 'node:test';

import { answerServerError } from './serverError.mjs';

function fakeResponse(headersSent) {
  const calls = [];
  return {
    calls,
    headersSent,
    writeHead(status) {
      calls.push(['writeHead', status]);
      return this;
    },
    end() {
      calls.push(['end']);
    },
    destroy() {
      calls.push(['destroy']);
    },
  };
}

test('answers 500 when no headers have been sent', () => {
  const response = fakeResponse(false);
  answerServerError(response);
  assert.deepEqual(response.calls, [['writeHead', 500], ['end']]);
});

test('closes the response when headers have already been sent', () => {
  const response = fakeResponse(true);
  answerServerError(response);
  assert.deepEqual(response.calls, [['destroy']]);
});
