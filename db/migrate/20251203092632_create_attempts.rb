class CreateAttempts < ActiveRecord::Migration[8.0]
  def change
    create_table :attempts do |t|
      t.references :user, null: false, foreign_key: true
      t.references :challenge, null: false, foreign_key: true
      t.integer :click_x
      t.integer :click_y
      t.boolean :is_correct
      t.integer :time_taken

      t.timestamps
    end
  end
end
