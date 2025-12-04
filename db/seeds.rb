# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end


challenges = [
  {
    title: "Find Waldo at the Beach",
    description: "Waldo is hiding somewhere at the beach ...",
    image_url: "/images/waldo_beach.jpg",
    waldo_x: 350,  # Actual position of Waldo in the image
    waldo_y: 420,  # (these are pre-determined when you analyze the image)
    tolerance: 50
  },
  {
    title: "Find Waldo at the Castle",
    description: "Waldo is exploring the castle grounds...",
    image_url: "/images/waldo_castle.jpeg",
    waldo_x: 100,  # Actual position of Waldo in the image
    waldo_y: 100,  # (these are pre-determined when you analyze the image)
    tolerance: 50
  },
  {
    title: "Find Waldo in the Crowd",
    description: "Waldo is lost in a sea of people...",
    image_url: "/images/waldo_crowd.jpg",
    waldo_x: 100,  # Actual position of Waldo in the image
    waldo_y: 100,  # (these are pre-determined when you analyze the image)
    tolerance: 50
  },
  {
    title: "Find Waldo somewhere",
    description: "Where in the world is Waldo?",
    image_url: "/images/waldo_somewhere.jpg",
    waldo_x: 100,  # Actual position of Waldo in the image
    waldo_y: 100,  # (these are pre-determined when you analyze the image)
    tolerance: 50
  }
]

challenges.each do |challenge|
  Challenge.create!(challenge)
end

# Users
[ "Hunter1", "Hunter2" ].each do |username|
  User.create!(username: username)
end
