import "./App.css";
import PassingDataWithContext from "./Components/PassingDataWithContext";
import WithOutPassingPropsEither from "./Components/WithOutPassingPropsEither";
import ContextPassesThroughIntermediateComponents from "./Components/ContextPassesThroughIntermediateComponents";
import ReplacePropDrillingWithContext from "./Components/ReplacePropDrillingWithContext";
function App() {
  return (
    <>
      <h1 className="text-green-800 text-3xl">
        Passing Data Deeply with Context
      </h1>
      <PassingDataWithContext />
      <WithOutPassingPropsEither />
      <ContextPassesThroughIntermediateComponents />
      <ReplacePropDrillingWithContext />
    </>
  );
}

export default App;
