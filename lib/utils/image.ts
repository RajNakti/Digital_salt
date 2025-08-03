/**
 * Generate profile image URL from user profile image data
 * @param profileImage - User profile image object with fileId
 * @returns URL string for the profile image or null if no image
 */
export function getProfileImageUrl(profileImage?: {
  fileId: string
  filename: string
  contentType: string
} | string): string | null {
  // Handle legacy string format (direct URL)
  if (typeof profileImage === 'string') {
    return profileImage
  }

  // Handle new object format with fileId
  if (!profileImage || !profileImage.fileId) {
    return null
  }

  return `/api/images/${profileImage.fileId}`
}

/**
 * Generate profile image URL by user ID
 * @param userId - User ID
 * @returns URL string for the profile image
 */
export function getProfileImageUrlByUserId(userId: string): string {
  return `/api/profile-image/${userId}`
}
