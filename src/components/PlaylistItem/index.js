import {AiOutlineDelete} from 'react-icons/ai'
import './index.css'

const PlaylistItem = props => {
  const {playlistItemDetails, deletePlaylist} = props
  const {id, imageUrl, name, genre, duration} = playlistItemDetails

  const onClickDeleteItem = () => {
    deletePlaylist(id)
  }

  return (
    <li className="list-item-container">
      <div className="image-name-container">
        <img className="playlist-image" src={imageUrl} alt="track" />
        <div className="name-genre-container">
          <p className="name">{name}</p>
          <p className="genre">{genre}</p>
        </div>
      </div>
      <div className="duration-button-container">
        <p className="duration">{duration}</p>
        <button
          type="button"
          className="delete-button"
          data-testid="delete"
          onClick={onClickDeleteItem}
        >
          <AiOutlineDelete className="delete-icon" />
        </button>
      </div>
    </li>
  )
}

export default PlaylistItem
