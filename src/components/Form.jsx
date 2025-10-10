import { useContext, useState } from "react";
import PokeContext from "../Context/PokeContext";

const Form = () => {
  const { pokemon, dispatch, score, chances } = useContext(PokeContext);

  const [answer, setAnswer] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    if (answer.toLocaleLowerCase() === pokemon.name) {
      //Increase Score
      dispatch({
        type: "INCREASE_SCORE",
      });

      dispatch({
        type: "TOGGLE_VISIBILITY",
      });
    } else {
      //Decrease Score
      dispatch({
        type: "DECREASE_LIFE",
      });

      dispatch({
        type: "TOGGLE_VISIBILITY",
      });
    }
    setAnswer("");
  };

  if (score === 1000 || chances === 0) {
    return (
      <div className="border border-gray-300 rounded-md p-4 flex justify-center">
        <button
          onClick={() => (window.location.href = "/")}
          className="my-2 rounded-md bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full py-2 text-white font-bold "
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handlesubmit}
      className="my-4 border border-gray-300 rounded-md p-4"
    >
      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        type="text"
        className="border border-gray-400 rounded-md p-2.5 w-full"
        placeholder="Enter Pokemon Name"
        required
      />
      <button className="my-2 rounded-md bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full py-2 text-white font-bold ">
        Submit Answer
      </button>
    </form>
  );
};

export default Form;
