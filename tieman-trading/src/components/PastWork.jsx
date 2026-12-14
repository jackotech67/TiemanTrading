import { useState, useEffect } from 'react'
import { fetchPastWork } from '../data/sanity.js'
import './PastWork.css'

function PastWork() {
    const [isOpen, setIsOpen] = useState(false)
    const [items, setItems] = useState([])
    const [status, setStatus] = useState('idle')
    const [index, setIndex] = useState(0)
    const [photoIndex, setPhotoIndex] = useState(0)

    const item = items[index]
    const photos = item?.images ?? []

    // Preload the first photo of every piece, plus every photo of the piece on show
    useEffect(() => {
        const urls = new Set([
            ...items.map((piece) => piece.images[0]),
            ...(item?.images ?? []),
        ])

        for (const url of urls) {
            const image = new Image()
            image.src = url
        }
    }, [items, item])

    function showPiece(newIndex) {
        setIndex(newIndex)
        setPhotoIndex(0)
    }

    function toggle() {
        setIsOpen(!isOpen)

        if (status !== 'idle') return

        setStatus('loading')
        fetchPastWork()
            .then((result) => {
                setItems(result)
                setStatus('ready')
            })
            .catch((error) => {
                console.error('Could not load past work from Sanity', error)
                setStatus('error')
            })
    }

    return (
        <div className='past-work'>
            <button
                type='button'
                className='past-work-toggle'
                aria-expanded={isOpen}
                aria-controls='past-work-panel'
                onClick={toggle}
            >
                {isOpen ? 'See less ⌃' : 'You may also like ⌄'}
            </button>

            {isOpen && (
                <div className='past-work-panel' id='past-work-panel'>
                    {status === 'loading' && <p role='status'>Loading past work…</p>}
                    {status === 'error' && <p role='alert'>Couldn’t load past work.</p>}
                    {status === 'ready' && items.length === 0 && <p>No past work yet.</p>}

                    {item && (
                        <>
                            <div className='past-work-text'>
                                <span className='past-work-eyebrow'>Past creations</span>
                                <h3>{item.name}</h3>
                                {item.description && <p>{item.description}</p>}
                                <a href='#contact' className='past-work-enquire'>
                                    Enquire about a similar piece →
                                </a>

                                {items.length > 1 && (
                                    <div className='past-work-controls'>
                                        <button
                                            type='button'
                                            className='past-work-prev'
                                            aria-label='Previous piece'
                                            onClick={() => showPiece(
                                                (index - 1 + items.length) % items.length
                                            )}
                                        >
                                            ‹
                                        </button>

                                        <span className='past-work-counter' aria-live='polite'>
                                            {`${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`}
                                        </span>

                                        <button
                                            type='button'
                                            className='past-work-next'
                                            aria-label='Next piece'
                                            onClick={() => showPiece(
                                                (index + 1) % items.length
                                            )}
                                        >
                                            ›
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className='past-work-media'>
                                <img
                                    loading='lazy'
                                    src={photos[photoIndex]}
                                    alt={item.name}
                                />

                                {photos.length > 1 && (
                                    <>
                                        <button
                                            type='button'
                                            className='past-work-photo-prev'
                                            aria-label='Previous photo'
                                            onClick={() => setPhotoIndex(
                                                (photoIndex - 1 + photos.length) % photos.length
                                            )}
                                        >
                                            ‹
                                        </button>

                                        <button
                                            type='button'
                                            className='past-work-photo-next'
                                            aria-label='Next photo'
                                            onClick={() => setPhotoIndex(
                                                (photoIndex + 1) % photos.length
                                            )}
                                        >
                                            ›
                                        </button>

                                        <span className='past-work-photo-counter' aria-live='polite'>
                                            {`${photoIndex + 1} / ${photos.length}`}
                                        </span>
                                    </>
                                )}
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default PastWork
