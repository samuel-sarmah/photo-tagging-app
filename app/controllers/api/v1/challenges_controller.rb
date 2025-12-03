class Api::V1::ChallengesController < ApplicationController
  before_action :set_challenge, only: %i[show]

  def index
    challenges = Challenge.all
    render json: challenges.select(:id, :title, :description, :image_url)
  end

  def show
    render json: @challenge.as_json(only: [ :id, :title, :description, :image_url, :tolerance ])
  end

  private

  def challenge_params
    params.permit(:title, :description, :image_url)
  end

  def set_challenge
    @challenge = Challenge.find(params[:id])
  end
end
