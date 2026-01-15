import countries from "countries-list";

const CountryDropdown = (props) => {
  const { onChange, value } = props;

  // List of allowed country codes (USA, UK, Australia)
  const allowedCountries = ["IN", "AU", "GB", "US"];

  // Filter and map over the allowed countries only
  const countryOptions = allowedCountries.map((code) => (
    <option key={code} value={code}>
      {countries.countries[code].name}
    </option>
  ));

  return (
    <select onChange={onChange} value={value} required>
      <option value="">Select your Country</option>
      {countryOptions}
    </select>
  );
};

export default CountryDropdown;
