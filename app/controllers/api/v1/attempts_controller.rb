class Api::V1::AttemptsController < ApplicationController
  skip_before_action :verify_authenticity_token

  def create
    challenge = Challenge.find(params[:challenge_id])

    user = User.find_or_create_by!(username: params[:username])

    # Calculate the distance from click to Waldo
    click_x = params[:click_x].to_i
    click_y = params[:click_y].to_i
    distance = Math.sqrt((click_x - challenge.waldo_x)**2 + (click_y - challenge.waldo_y)**2)

    # Determine if correct
    is_correct = distance <= challenge.tolerance

    # Create the attempt record
    attempt = Attempt.create!(
      user: user,
      challenge: challenge,
      click_x: click_x,
      click_y: click_y,
      is_correct: is_correct,
      time_taken: params[:time_taken].to_i
    )

    # Return JSON response
    if is_correct
      render json: { is_correct: true, message: "You found Waldo!", attempt_id: attempt.id }
    else
      render json: { is_correct: false, message: "Keep looking!", attempt_id: attempt.id }
    end
  end

  private

  def attempt_params
    params.permit(:click_x, :click_y, :username, :time_taken)
  end
end
