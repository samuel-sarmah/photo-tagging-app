Rails.application.routes.draw do
  root "homepage#index"
  get "homepage/index"
  namespace :api do
    namespace :v1 do
      get "leaderboard", to: "leaderboard#index"
      resources :challenges, only: [ :index, :show ] do
        resources :attempts, only: [ :create ]
      end
    end
  end
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check
end
