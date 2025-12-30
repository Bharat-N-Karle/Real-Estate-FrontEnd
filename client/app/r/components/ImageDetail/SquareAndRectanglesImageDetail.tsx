import React, { useState } from "react";
import styles from "./styles/SquareAndRectanglesImageDetail.module.css";
import { Button, Image, Modal } from "antd";

interface Room {
  roomInfo: {
    postImages: {
      urlImagePost: string;
    }[];
  };
}

interface IProps {
  room: Room;
}

const SquareAndRectanglesImageDetail: React.FC<IProps> = ({ room }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const images = room.roomInfo.postImages;
  const imageCount = images.length;

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  // Case: 3 or more images
  if (imageCount >= 3) {
    return (
      <div className="flex gap-2">
        {/* Square image */}
        <div className={styles.square}>
          <Image
            src={images[0].urlImagePost}
            alt="Square image"
            style={{
              width: "500px",
              height: "520px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
          />
        </div>

        {/* Rectangular images */}
        <div className={styles.rectangles}>
          {/* Top rectangle */}
          <div className={`mb-4 ${styles.rectangle}`}>
            <Image
              src={images[1].urlImagePost}
              alt="Rectangle image"
              style={{
                width: "1200px",
                height: "252px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />
          </div>

          {/* Bottom rectangle */}
          <div className={styles.rectangle}>
            <Image
              src={images[2].urlImagePost}
              alt="Rectangle image"
              style={{
                width: "1200px",
                height: "252px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />

            {/* Button at the bottom-right corner */}
            <div className={styles.buttonContainerThreeImages}>
              <Button className={styles.btn} onClick={showModal}>
                Show more images
              </Button>
            </div>
          </div>
        </div>

        <Modal
          title="All images"
          open={isModalVisible}
          onCancel={handleCancel}
          footer={null}
          width="80%"
          bodyStyle={{ maxHeight: "70vh", overflow: "auto" }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {images.map((image, index) => (
              <Image
                key={index}
                src={image.urlImagePost}
                alt={`Image ${index + 1}`}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
            ))}
          </div>
        </Modal>
      </div>
    );
  }

  // Case: 2 images
  if (imageCount >= 2) {
    return (
      <div className="flex gap-1">
        {/* Square image */}
        <div className={styles.square1}>
          <Image
            src={images[0].urlImagePost}
            alt="Square image"
            style={{
              width: "500px",
              height: "500px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
          />
        </div>

        {/* Rectangle image */}
        <div className={styles.rectangles}>
          <div className={styles.rectangle}>
            <Image
              src={images[1].urlImagePost}
              alt="Rectangle image"
              style={{
                width: "610px",
                height: "500px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />
            <div className={styles.buttonContainerTwoImages}>
              <Button className={styles.btn1} onClick={showModal}>
                Show more images
              </Button>
            </div>
          </div>
        </div>

        <Modal
          title="All images"
          open={isModalVisible}
          onCancel={handleCancel}
          footer={null}
          width="80%"
          bodyStyle={{ maxHeight: "70vh", overflow: "auto" }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {images.map((image, index) => (
              <Image
                key={index}
                src={image.urlImagePost}
                alt={`Image ${index + 1}`}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
            ))}
          </div>
        </Modal>
      </div>
    );
  }

  // Case: 1 image
  if (imageCount === 1) {
    return (
      <div className="flex gap-2">
        <div className={styles.square2}>
          <Image
            src={images[0].urlImagePost}
            alt="Square image"
            style={{
              width: "1200px",
              height: "500px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
          />
        </div>
      </div>
    );
  }

  return null;
};

export default SquareAndRectanglesImageDetail;
