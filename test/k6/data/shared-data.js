import { SharedArray } from 'k6/data';

export const searchTerms = new SharedArray('search terms', function () {
  return JSON.parse(open('./search-terms.json'));
});