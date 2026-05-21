var terms = [
  { term: 'Chile',        expected: 'Chile' },
  { term: 'Argentina',    expected: 'Argentina' },
  { term: 'Python',       expected: 'Python programming language' },
  { term: 'React Native', expected: 'React Native' }
];

var idx = typeof CURRENT_INDEX !== 'undefined' ? parseInt(CURRENT_INDEX) : 0;
var current = terms[idx];

output.SEARCH_TERM  = current.term;
output.EXPECTED_TEXT = current.expected;
output.TOTAL        = terms.length;
