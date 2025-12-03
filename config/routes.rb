Rails.application.routes.draw do
  get "attempts/create"
  namespace :api do
    namespace :v1 do
      get "challenges/index"
      get "challenges/show"
      get "challenges/index"
      get "challenges/create"
      get "challenges/show"
      get "challenges/destroy"
    end
  end
  root "homepage#index"
  get "homepage/index"
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check
end
