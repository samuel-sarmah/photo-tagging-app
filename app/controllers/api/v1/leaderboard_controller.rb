class Api::V1::LeaderboardController < ApplicationController
  skip_before_action :verify_authenticity_token
  def index
    leaderboard = Attempt
                  .where(is_correct: true)
                  .joins(:user)
                  .group(:user_id, "users.username")
                  .select("users.username, MIN(attempts.time_taken) as best_time, COUNT(*) as wins")
                  .order("best_time ASC")

    render json: leaderboard
  end
end
