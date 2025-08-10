import { useState } from "react";
import CountUp from "./components/CountUp";
import confetti from "canvas-confetti";

function App() {
  const [birthdate, setBirthdate] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = (e) => {
    e.preventDefault();
    if (age) setAge(null);
    const today = new Date();
    const birthDate = new Date(birthdate);
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    setAge({ years, months, days });
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="h-screen bg-gradient-to-b from-orange-300 via-orange-400 to-orange-500">
      <div className="flex flex-col items-center justify-center h-screen max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-300">
          Welcome to, Age Calculator
        </h1>
        <p className="text-lg text-white mb-4">
          Calculate your age in years, months, and days.
        </p>
        <form
          onSubmit={calculateAge}
          className="w-full max-w-md bg-white/5 border-1 border-white/15 p-6 rounded-lg shadow-2xl backdrop-blur-md"
        >
          <div className="mb-4">
            <label
              className="block text-sm font-medium text-white mb-2"
              htmlFor="birthdate"
            >
              Enter your birthdate:
            </label>
            <input
              type="date"
              id="birthdate"
              className="w-full p-2 border text-black border-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-0"
              required
              placeholder="DD-MM-YYYY"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-orange-600 transition duration-500 hover:cursor-pointer hover:scale-105 hover:shadow-lg"
          >
            Calculate Age
          </button>
        </form>
        <div className="mt-8 text-center">
          <p className="text-lg text-white">
            {!age ? (
              "Your age will be displayed here once calculated."
            ) : (
              <h1 className="text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-b from-neutral-200 to-neutral-300 mt-4">
                <CountUp
                  from={0}
                  to={age.years}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />{" "}
                years,
                <CountUp
                  from={0}
                  to={age.months}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />{" "}
                months,
                <CountUp
                  from={0}
                  to={age.days}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />{" "}
                days old.
              </h1>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
