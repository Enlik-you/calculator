// v1 (first AI draft) - input validation
(function (root) {
  function validateName(name) {
    if (!name || name.length < 2 || name.length > 50) return 'Name must be 2-50 characters.';
    return null;
  }
  function validateStudentId(id) {
    if (!/^S\d{6}$/.test(id)) return 'Student ID must look like S123456.';
    return null;
  }
  const api = { validateName, validateStudentId };
  if (typeof module !== 'undefined') module.exports = api; else root.Validation = api;
})(this);
