import React from "react";
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom';
import Home from "./pages/Home";
import About from "./pages/About";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import ContactLayout from "./layout/ContactLayout";
import RootLayout from "./layout/RootLayout";
import ContactInfo from "./pages/ContactInfo";
import ContactForm from "./pages/ContactForm";
import NotFound from "./components/NotFound";
import JobsLayout from "./layout/JobsLayout";
import Jobs, { JobsLoader } from "./pages/Jobs";
import JobDetails, { jobDetailsloader } from "./components/JobDetails";
import Error from "./components/Error";

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="product" element={<Product />} />
        <Route path="contact" element={<ContactLayout />} >
          <Route path="info" element={<ContactInfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route>
        <Route path="jobs" element={<JobsLayout/>} errorElement={<Error/>}>
          <Route index element={<Jobs/> } loader={JobsLoader} />
          <Route path=":id" element={<JobDetails/>} loader={jobDetailsloader} />
        </Route>
        <Route path="*" element={<NotFound/>} />
        
      </Route>
    )
  )


  return(
    <RouterProvider router={router} />
  )

}

export default App;