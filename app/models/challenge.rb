class Challenge < ApplicationRecord
  has_many :attempts, dependent: :destroy
  has_many :users, through: :attempts
end
