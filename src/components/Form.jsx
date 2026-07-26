// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

import { useCities } from "../contexts/CitiesContext";

import Spinner from "./Spinner";
import Message from "./Message";
import Button from "./Button";
import styles from "./Form.module.css";
import BackButton from "./BackButton";
import { useUrlPosition } from "../hooks/useUrlPosition";
import { useNavigate } from "react-router-dom";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

const BASE_URL = "https://api-bdc.net/data/reverse-geocode";
const API_KEY = "bdc_7b188b5800814619938bd304f073be1b";

function Form() {
  const [mapLat, mapLng] = useUrlPosition();
  const { addCity, isLoading: isLoadingAddCity } = useCities();
  const navigate = useNavigate();

  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");

  const [isLoadingGeocode, setIsLoadingGeocode] = useState(false);
  const [errorMessageGeocode, setErrorMessageGeocode] = useState("");
  const [emoji, setEmoji] = useState("");

  useEffect(
    function () {
      if (!mapLat || !mapLng) return;

      async function geoCode() {
        try {
          setErrorMessageGeocode("");
          setIsLoadingGeocode(true);

          const res = await fetch(
            `${BASE_URL}?key=${API_KEY}&latitude=${mapLat}&longitude=${mapLng}`
          );
          const data = await res.json();

          if (!data.countryCode)
            throw new Error(
              "That doesn't seem to be a city. Click somewhere else 😉"
            );

          setCityName(data.city || data.locality || "");
          setCountry(data.countryName);
          setEmoji(convertToEmoji(data.countryCode));
        } catch (err) {
          setErrorMessageGeocode(err.message);
        } finally {
          setIsLoadingGeocode(false);
        }
      }

      geoCode();
    },
    [mapLat, mapLng]
  );

  async function handleSubmit(e) {
    e.preventDefault();

    const newCityData = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: {
        lat: mapLat,
        lng: mapLng,
      },
    };

    await addCity(newCityData);
    navigate("/app/cities");
  }

  if (!mapLat || !mapLng)
    return <Message message="Click anywhere on the map to begin" />;

  if (errorMessageGeocode) return <Message message={errorMessageGeocode} />;

  if (isLoadingGeocode) return <Spinner />;

  console.log(isLoadingAddCity);

  return (
    <form
      className={`${styles.form} ${isLoadingAddCity ? styles.loading : ""}`}
      onSubmit={handleSubmit}
    >
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        <span className={styles.flag}>{emoji}</span>
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        <DatePicker
          id="date"
          selected={date}
          onChange={(date) => setDate(date)}
          dateFormat="dd/MM/yyyy"
        />
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type="primary">Add</Button>

        <BackButton />
      </div>
    </form>
  );
}

export default Form;
