// Product photos are shot on a #e9e9e9 backdrop (one is pure white). Matching the frame to the
// backdrop lets the picture melt into its container instead of floating as a grey square.
export const PHOTO_BG = "#e9e9e9";

export const photoBg = (image: string) => (image.endsWith("/continuous-sterilizer.jpg") ? "#ffffff" : PHOTO_BG);
