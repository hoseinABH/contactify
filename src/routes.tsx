import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';

const ContactList = lazy(() => import('@pages/contact-list'));
const ContactDetails = lazy(() => import('@pages/contact-details'));

function App() {
  return (
    <Suspense fallback={false}>
      <Routes>
        <Route path="/" element={<ContactList />} />
        <Route path="/contacts/:id" element={<ContactDetails />} />
      </Routes>
    </Suspense>
  );
}

export default App;
