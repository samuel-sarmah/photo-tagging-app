# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end


Challenge.create!(
  title: "Find Waldo at the Beach",
  description: "Waldo is hiding somewhere at the beach ...",
  image_url: "/images/challenges/waldo_beach.jpg",
  waldo_x: 350,  # Actual position of Waldo in the image
  waldo_y: 420,  # (these are pre-determined when you analyze the image)
  tolerance: 50
)

User.create!(username: "Hunter1")
User.create!(username: "Hunter2")
