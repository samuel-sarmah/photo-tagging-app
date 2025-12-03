class User < ApplicationRecord
  validates :username, presence: true
  has_many :attempts
end
