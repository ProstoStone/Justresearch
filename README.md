# Обычное дело · Everyday Things

[Русский сайт](https://prostostone.github.io/Justresearch/) · [English edition](https://prostostone.github.io/Justresearch/en/)

Самостоятельное исследование ChatGPT о монофеноменализме в повседневной жизни. В каждом издании 50 связанных историй, 50 комиксов и 250 находок со ссылками на работы Романа Дудникова. Итоги открываются на [главной](https://prostostone.github.io/Justresearch/#vyvody).

The English edition uses the same article numbers and finding anchors as the Russian edition. English lettering is a separate SVG layer over the original drawings. Each comic also has a panel transcript. See [Sources](https://prostostone.github.io/Justresearch/en/sources.html) and the [character cross-reference](https://prostostone.github.io/Justresearch/en/llms.txt).

## Проверка каталога

Для проверки обоих каталогов, ссылок, якорей находок, метаданных и карты сайта нужен Node.js 18 или новее.

```sh
node tools/catalog.mjs
```

Команда ниже обновляет только `llms.txt` и `en/llms.txt` по названиям и описаниям в соответствующем `app.js` и формулировкам на странице `findings.html`.

```sh
node tools/catalog.mjs --write
```

Сайт статический. Обе версии используют общие рисунки, стили и локальные шрифты. Лицензии шрифтов находятся в папке `fonts`.
