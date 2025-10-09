import React from 'react';
import Portfoliopage from './Page/Portfoliopage';
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Portfoliopage />} />
        {/* <Route path="/skills" element={<div>Skills Section</div>} /> */}
    </Routes>
  );
};

export default App;
