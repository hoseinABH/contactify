import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';
// Common components
import { Spinner } from '@components/ui';

const ContactList = lazy(() => import('@pages/contact-list'));
const ContactDetails = lazy(() => import('@pages/contact-details'));

function App() {
  return (
    <Suspense fallback={<Spinner wrapperClass="min-h-screen justify-center" />}>
      <Routes>
        <Route path="/" element={<ContactList />} />
        <Route path="/contacts/:id" element={<ContactDetails />} />
      </Routes>
    </Suspense>
  );
}

export default App;
