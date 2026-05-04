   

import { useTranslation } from "react-i18next";

export default function Selectlangaug () {
  const { i18n } = useTranslation();

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  }
  return (
    <div>
      <select
        value={i18n.language}
        onChange={(e) => TranslateClick(e.target.value)}
      >
        <option value="en">Eng</option>
        <option value="ru">Ру</option>
      </select>
    </div>
  );
}
