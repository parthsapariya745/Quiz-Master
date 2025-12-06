import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Quiz from "./Quiz"
import Score from "./Score"
import { useState } from "react"
import QuizContext from "../createContext"

const App = () => {
  const [increaseScore, setIncreaseScore] = useState(0)

  return (
    <div>
      <QuizContext.Provider value={{ increaseScore, setIncreaseScore }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/Quiz" element={<Quiz />}></Route>
            <Route path="/Score" element={<Score />}></Route>
          </Routes>
        </BrowserRouter>
      </QuizContext.Provider>
    </div>
  )
}
export default App