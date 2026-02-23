module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // Новая функциональность
        'fix', // Исправление бага
        'docs', // Документация
        'style', // Форматирование, отступы и т.д.
        'refactor', // Рефакторинг
        'perf', // Производительность
        'test', // Тесты
        'chore', // Обслуживание
        'revert', // Откат
        'security', // Безопасность
      ],
    ],
  },
};
