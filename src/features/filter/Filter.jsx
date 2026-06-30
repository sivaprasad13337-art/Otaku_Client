import React, { useState, useEffect } from "react";
import "../../Assets/css/Filter.css";
import { filterItemsLang, filterItemsMedia } from "./fiterDropdownItems";
import { useSelector, useDispatch } from "react-redux";
import {
  selectFilteredAnimes,
  selectFilterLang,
  selectFilterMedia,
  setFilterKey,
} from "./filterSlice";

import {
  fetchAnimesByAlphabet,
  // fetchSavedAnimes,
  fetchPopularAnimes,
} from "./filterSlice";
import {
  fetchSavedAnimes,
  savedLang,
  selectSavedLang,
  selectSavedMedia,
  setFilterObj,
} from "../saveAnime/savedSlice";
import { TbAdjustmentsHorizontal } from "react-icons/tb";

function Filter({ Page }) {
  // const lang = useSelector(selectFilterLang);
  // const media = useSelector(selectFilterMedia);
  // const savedLang = JSON.parse(localStorage.getItem("FilterObj"))?.lang;
  // const savedMedia = JSON.parse(localStorage.getItem("FilterObj"))?.media;
  const [filterComp, setFilterComp] = useState(false);
  const animes = useSelector(selectFilteredAnimes);
  const [filterLang, setFilterLang] = useState(
    JSON.parse(localStorage.getItem("FilterObj"))?.lang
  );
  const [filterMedia, setFilterMedia] = useState(
    JSON.parse(localStorage.getItem("FilterObj"))?.media
  );
  // const [Lang, setLang] = useState(savedLang);
  // const [Media, setMedia] = useState(savedMedia);
  const dispatch = useDispatch();

  // console.log("saved Media", savedMedia);

  useEffect(() => {
    dispatch(setFilterObj({ lang: filterLang, media: filterMedia }));
    console.log("====================================");
    console.log("the itemd: ", filterLang, filterMedia);
    console.log("====================================");
    if (Page === "Alphabetical") {
      dispatch(fetchAnimesByAlphabet());
    } else if (Page === "saved") {
      dispatch(fetchSavedAnimes());
    } else if (Page === "popular") {
      dispatch(fetchPopularAnimes());
    }
  }, [dispatch, Page, filterLang, filterMedia]);

  // const handleFilterLang = (type) => {
  //   dispatch(setFilterObj({ lang: type, media: filterMedia }));
  //   setFilterLang(type);
  // };

  // const handleFilterMedia = (type) => {
  //   dispatch(setFilterObj({ lang: filterLang, media: type }));
  //   setFilterMedia(type);
  //   console.log("====================================");
  //   console.log("inside filter media called");
  //   console.log("====================================");
  // };

  return (
    <div
      className="text-base p-2 text-neutral-500 font-semibold cursor-pointer hover:text-white hover:bg-zinc-700 relative"
      onClick={() => setFilterComp(!filterComp)}
    >
      <TbAdjustmentsHorizontal size={25} className="inline" />
      FILTER
      {filterComp && (
        <div className="bg-gray-700 w-48 absolute top-11 left-0 z-50">
          {/* Language Filter */}
          <ul className="p-0">
            <span className="font-semibold text-lg text-white ml-4">
              Language
            </span>
            {filterItemsLang.map((item) => (
              <li
                key={item.id}
                className={
                  filterLang !== item.type
                    ? "pl-4 pr-20 py-2 hover:bg-gray-800 text-gray-500 hover:text-white cursor-pointer"
                    : "pl-4 pr-20 py-2 hover:bg-gray-800 text-white cursor-pointer"
                }
                onClick={() => setFilterLang(item.type)}
              >
                <input
                  type="radio"
                  className="mr-2 text-transparent"
                  checked={item.type === filterLang}
                  readOnly
                />
                {item.title}
              </li>
            ))}
          </ul>

          {/* Media Filter */}
          <ul className="p-0">
            <span className="font-semibold text-lg text-white ml-4">Media</span>
            {filterItemsMedia.map((item) => (
              <li
                key={item.id}
                className={
                  filterMedia !== item.type
                    ? "pl-4 pr-20 py-2 hover:bg-gray-800 text-gray-500 hover:text-white cursor-pointer"
                    : "pl-4 pr-20 py-2 hover:bg-gray-800 text-white cursor-pointer"
                }
                onClick={() => setFilterMedia(item.type)}
              >
                <input
                  type="radio"
                  className="mr-2 text-transparent"
                  checked={item.type === filterMedia}
                  readOnly
                />
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Filter;
