import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import CategoryBar from './components/CategoryBar.jsx'
import Gallery from './components/Gallery.jsx'
import AddPhotoModal from './components/AddPhotoModal.jsx'
import FiltersOffcanvas from './components/FiltersOffcanvas.jsx'
import Footer from './components/Footer.jsx'
import photos from './data/photos.json'
import './App.css'

function App()
{
  const [zdjecia, setZdjecia] = useState(photos);
  const [aktywnaKategoria, setAktywnaKategoria] = useState('wszystkie')
  
  const widoczne =
    aktywnaKategoria === 'wszystkie'
    ? zdjecia
    : zdjecia.filter(z => z.category === aktywnaKategoria)

    /**
     * Removes a photo from the gallery by its ID.
     *
     * @param {number} id - The unique ID of the photo to remove.
     * @returns {void}
     */
    function usunZdjecie(id) {
      setZdjecia(zdjecia.filter(z => z.id !== id))
    }

    /**
     * Adds a new photo to the gallery.
     * Automatically generates a new ID and sets favorite to false.
     *
     * @param {Object} nowe - The new photo object.
     * @returns {void}
     */
    function dodajZdjecie(nowe) {
      const noweId = Math.max(...zdjecia.map(z => z.id)) + 1
      setZdjecia([...zdjecia, { ...nowe, id: noweId, favorite: false }])
    }

    /**
     * Toggles the favorite status of a photo.
     *
     * @param {number} id - The unique ID of the photo to update.
     * @returns {void}
     */
    function przelaczUlubione(id) {
      setZdjecia(
        zdjecia.map(z => (z.id === id ? { ...z, favorite: !z.favorite } : z))
      )
    }

  return(
    <>
    <Navbar />
      <Header />

      <main className="container">
        <CategoryBar aktywna={aktywnaKategoria} onWybierz={setAktywnaKategoria} />

        <p className="text-body-secondary">
          Wyświetlono {widoczne.length} z {zdjecia.length} zdjęć
        </p>

        {widoczne.length === 0 && (
          <div className="alert alert-warning">
            Nie znaleziono zdjęć w tej kategorii.
          </div>
        )}
        

        <Gallery zdjecia={widoczne} onUsun={usunZdjecie} onPrzelacz={przelaczUlubione}/>
      </main>

      <Footer />
      <AddPhotoModal onDodaj={dodajZdjecie} />
      <FiltersOffcanvas aktywna={aktywnaKategoria} onWybierz={setAktywnaKategoria} />
    </>
  )
}

export default App