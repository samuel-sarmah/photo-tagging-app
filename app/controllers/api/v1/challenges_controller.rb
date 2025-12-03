class Api::V1::ChallengesController < ApplicationController
  skip_before_action :verify_authenticity_token
  before_action :set_challenge, only: %i[show]

  def index
    challenges = Challenge.all
    render json: challenges.select(:id, :title, :description, :image_url)
  end

  def show
    render json: @challenge.as_json(only: [ :id, :title, :description, :image_url, :tolerance ])
  end

  private

  def set_challenge
    @challenge = Challenge.find(params[:id])
  end
end
