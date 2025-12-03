class CreateChallenges < ActiveRecord::Migration[8.0]
  def change
    create_table :challenges do |t|
      t.string :title
      t.text :description
      t.integer :waldo_x
      t.integer :waldo_y
      t.integer :tolerance
      t.string :image_url

      t.timestamps
    end
  end
end
